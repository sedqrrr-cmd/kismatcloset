import NextAuth from 'next-auth';
import Google from 'next-auth/providers/google';
import dbConnect from './lib/db/connection';
import User from './lib/models/User';

export const { handlers, auth, signIn, signOut } = NextAuth({
  providers: [
    Google({
      clientId: process.env.AUTH_GOOGLE_ID,
      clientSecret: process.env.AUTH_GOOGLE_SECRET,
    }),
  ],
  pages: {
    signIn: '/login',
  },
  callbacks: {
    async signIn({ user, account }) {
      try {
        await dbConnect();

        let existingUser = await User.findOne({ email: user.email });

        if (!existingUser) {
          existingUser = await User.create({
            name: user.name,
            email: user.email,
            image: user.image,
            googleId: account.providerAccountId,
            role: 'user',
          });
        }

        return true;
      } catch (error) {
        console.error('SignIn callback error:', error);
        return false;
      }
    },
    async jwt({ token, account }) {
      try {
        if (account) {
          await dbConnect();
          const user = await User.findOne({ email: token.email });
          if (user) {
            token.role = user.role;
            token.userId = user._id.toString();
          }
        }
      } catch (error) {
        console.error('JWT callback error:', error);
      }
      return token;
    },
    async session({ session, token }) {
      session.user.role = token.role;
      session.user.userId = token.userId;
      return session;
    },
  },
});
