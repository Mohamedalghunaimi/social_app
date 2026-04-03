const { User } = require('../models/user.model');

var GoogleStrategy = require('passport-google-oauth20').Strategy;

const googlePassport = (passport)=> {
    passport.use(new GoogleStrategy({
    clientID: process.env.clientID,
    clientSecret: process.env.clientSecret,
    callbackURL: "http://localhost:5000/api/auth/google/callback"
    },async(accessToken, refreshToken, profile, done)=> {
        try {
            const user = await User.findOne({email:profile._json.email})
            if(user) {
                return done(null,user)
            }
            
            const newUser = await User({
                email:profile._json.email,
                username:profile._json.email.split("@")[0],
                fullname :profile._json.name
            })
            const savedUser = await newUser.save();
            return done(null,savedUser)
            
        } catch (error) {
            console.log(error)
            done(error,false)
            
        }

    }))
passport.serializeUser(function(user, done) {
done(null, user.id);
});

passport.deserializeUser(function(id, done) {
User.findById(id, function(err, user) {
done(err, user);
});
});

}
module.exports = {
    googlePassport
}
