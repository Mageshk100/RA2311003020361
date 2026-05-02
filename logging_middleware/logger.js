const axios = require('axios');

const token = process.env.LOG_TOKEN || '<token>';

async function Log(stack, level, packageName, message) {
  console.log(stack, level, packageName, message);

  try {
    await axios.post(
      'http://20.207.122.201/evaluation-service/logs',
      {
        stack,
        level,
        package: packageName,
        message,
      },
      {
        headers: {
          Authorization: `Bearer ${token}`,
          'Content-Type': 'application/json',
        },
        timeout: 2000,
      }
    );
  } catch (error) {}
}

module.exports = Log;
