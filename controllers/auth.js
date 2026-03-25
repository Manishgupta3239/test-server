import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { User } from "../schema/userSchema.js";
import { client } from "../redis/redis-client.js";

export async function Signup(req, res) {
  try {
    const { name, email, password } = req.body;

    // check if user exists
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({
        success: false,
        message: "User already exists"
      });
    }

    // hash password
    const hashedPassword = await bcrypt.hash(password, 5);

    const user = await User.create({
      name,
      email,
      password: hashedPassword
    });

    res.status(201).json({
      success: true,
      message: "User created",
      user
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
}

export async function Login(req, res) {
  try {
    const { email, password } = req.body;

    // 1. Check Redis first
    let user = await client.get(`user:${email}`);

    if (user) {
      user = JSON.parse(user);
      console.log("user found in redis");
    } else {
      // 2. Fetch from DB
      console.log("user not found in redis");
      user = await User.findOne({ email });

      if (!user) {
        return res.status(404).json({
          success: false,
          message: "User not found"
        });
      }

      // 3. Store in Redis (cache for 5 mins)
      await client.setex(`user:${email}`, 60, JSON.stringify(user));
    }

    // 4. Compare password
    const isMatch = await bcrypt.compare(password, user.password);

    if (!isMatch) {
      return res.status(400).json({
        success: false,
        message: "Invalid password"
      });
    }

    // 5. Generate token
    const token = jwt.sign(
      { id: user._id },
      process.env.JWT_SECRET,
      { expiresIn: "1d" }
    );

    res.status(200).json({
      success: true,
      message: "Login successful",
      token
    });

  } catch (error) {
    console.log(error);
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
}

export async function Users(req, res) {
  try {
    const page = req.query.page || 1;
    const limit = 10000;
    const cacheKey = "users:50k";

    // 1. Check Redis
    const cached = await client.get(page);

    if (cached) {
      console.log("Cache HIT ⚡");
      return res.json(JSON.parse(cached));
    }

    console.log("Cache MISS ❌");

    // 2. Fetch only 10K users from DB
    const users = await User.find().skip((page - 1) * limit).limit(limit);

    // 3. Store in Redis (60 sec)
    await client.setex(`user:${page}`, 60, JSON.stringify(users));

    // 4. Return response
    res.json(users);

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
}


// export async function Users(req, res) {
//   try {
//     const users = await User.find().select("-password");

//     res.status(200).json({
//       success: true,
//       users
//     });

//   } catch (error) {
//     res.status(500).json({
//       success: false,
//       message: error.message
//     });
//   }
// }


export async function seedUsers(req, res) {
  try {
    const users = [];
    const num = 50000;
    // hash password ONCE (important optimization)
    const hashedPassword = await bcrypt.hash("123", 10);

    for (let i = 0; i < num; i++) {
      users.push({
        name: `User${i}`,
        email: `user${i}@test.com`,
        password: hashedPassword
      });
    }

    // insert all at once (VERY FAST)
    await User.insertMany(users);

    res.status(201).json({
      success: true,
      message: `${num} users inserted `
    });

  } catch (error) {
    console.error(error);
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
}