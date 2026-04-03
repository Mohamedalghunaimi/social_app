const { User } = require("../models/user.model")
const bcrypt = require("bcryptjs")

const LocalStrategy = require("passport-local").Strategy
const localPassport = (passport) => {
    passport.use(new LocalStrategy({
        usernameField:"email",
        passwordField:"password"
    },async(email,password,done)=> {
        try {
            const user = await User.findOne({email})
            if(!user) {
                return done(null,false)
            }
            const isMatch = await bcrypt.compare(password,user.password)
            if(!isMatch) {
                return done(null,false)
            }
            return done(null,user)
        } catch (error) {
            console.log(error)
            done(error,false)
        }
    }))
    passport.serializeUser(function(user, done) {
    done(null, user.id);
    });
    passport.deserializeUser(async function(id, done) {
        try {
        const user = await User.findById(id).select("-password")
            return done(null,user)
        } catch (error) {
            console.log(error)
            done(error,false)
        }
    });

}
module.exports = {
    localPassport
}