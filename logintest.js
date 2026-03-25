import http from "k6/http";
import { check } from "k6";

export let options = {
  vus: 300, // virtual users
  duration: "10s", // run for 10 seconds
};

export default function () {
  const payload = JSON.stringify({
    email: "user1@test.com",
    password: "123"
  });

  const params = {
    headers: {
      "Content-Type": "application/json",
    },
  };

  // const res = http.post("http://localhost:3000/api/auth/login", payload, params);
  // const res = http.get("http://localhost:80/");
  const res = http.get("http://localhost:3000/");

  check(res, {
    "status is 200": (r) => r.status === 200,
  });
}