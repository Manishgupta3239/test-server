module.exports = {
  apps: [
    {
      name: "server-1",
      script: "index.js",
      env: { PORT: 3001 }
    },
    {
      name: "server-2",
      script: "index.js",
      env: { PORT: 3002 }
    },
    {
      name: "server-3",
      script: "index.js",
      env: { PORT: 3003 }
    },
    // {
    //   name: "server-4",
    //   script: "index.js",
    //   env: { PORT: 3004 }
    // },
    // {
    //   name: "server-5",
    //   script: "index.js",
    //   env: { PORT: 3005 }
    // },
    // {
    //   name: "server-6",
    //   script: "index.js",
    //   env: { PORT: 3006 }
    // },{
    //   name: "server-7",
    //   script: "index.js",
    //   env: { PORT: 3007 }
    // },{
    //   name: "server-8",
    //   script: "index.js",
    //   env: { PORT: 3008 }
    // },
    // {
    //   name: "server-9",
    //   script: "index.js",
    //   env: { PORT: 3009 }
    // }
  ]
};