const { jwtVerify, SignJWT } = require('jose');
const dotenv = require('dotenv');

dotenv.config();

const SECRET = new TextEncoder().encode(process.env.SECRET_KEY);

async function createToken(payload) {
  return new SignJWT(payload)
    .setProtectedHeader({ alg: "HS256", typ: "JWT" })
    .setIssuedAt()
    .setExpirationTime("24h")
    .sign(SECRET);
}

async function verifyToken(token) {
  const { payload } = await jwtVerify(token, SECRET)
    .catch(error => console.log(error));
  return payload;
}

module.exports = { createToken, verifyToken };