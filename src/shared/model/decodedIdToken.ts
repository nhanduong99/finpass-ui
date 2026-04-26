// shape of jwt token after it is decoded.
export interface DecodedIdToken {
  aud: string,
  auth_time: number,
  email: string,
  email_verified: boolean,
  event_id: string,
  exp: number,
  iat: number,
  iss: string,
  jti: string,
  origin_jti: string,
  phone_number: string,
  phone_number_verified: boolean,
  sub: string,
  token_use: string,
}