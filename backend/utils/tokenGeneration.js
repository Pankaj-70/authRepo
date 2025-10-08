import jsonwebtoken from 'jsonwebtoken'

export const generateToken = (user) => {
  const payload = {_id: user._id, fullName: user.fullName, email: user.email};
  const secret = process.env.JWT_SECRET;  
  const token = jsonwebtoken.sign(payload, secret, {expiresIn: '1d'})
  return token;
}