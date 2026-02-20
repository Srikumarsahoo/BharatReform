import "next-auth"
import "next-auth/jwt"

declare module "next-auth" {
  interface Session {
    backendToken: string
    user: {
      name?:     string | null
      email?:    string | null
      image?:    string | null
      username:  string
      userId:    string
    }
  }

  interface User {
    backendToken?: string
    username?:     string
    userId?:       string
  }
}

declare module "next-auth/jwt" {
  interface JWT {
    backendToken?: string
    username?:     string
    userId?:       string
  }
}