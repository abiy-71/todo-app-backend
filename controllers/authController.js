require("dotenv").config();

const crypto = require('crypto');

const AuthModel = require('../models/authModel');

const bcrypt = require('bcrypt');

const jwt = require('jsonwebtoken');

const registerUser = (req, res) => {
    const { username, email, password } = req.body;

    if(!username || !email || !password) {
        return res.status(400).json({
      message: "All fields are required."
     });
   }

  const trimmedUsername = username.trim();
  const trimmedEmail =  email.trim();

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

   if(trimmedUsername.length === 0 || trimmedEmail.length === 0 || password.length === 0) {
    return res.status(400).json({
      message: "Username, email, and password cannot be empty.",
    });
   }

   if (trimmedUsername.length > 30) {
     return res.status(400).json({
       message: "username is too long",
     });
   }

   if (trimmedEmail.length > 255) {
     return res.status(400).json({
       message: "email is too long",
     });
   }

   if (password.length < 8) {
     return res.status(400).json({
       message: "password must be at least 8 character",
     });
   }

   if (typeof password !== "string") {
     return res.status(400).json({
       message: "Password must be a string.",
     });
   }

   if(!emailRegex.test(trimmedEmail)) {
    return res.status(400).json({
        message: "Invalid email format."
    })
   }

   AuthModel.checkUser(trimmedUsername,trimmedEmail, (err, result) => {
    if (err) {
      return res.status(500).json({
        message: "internal server error",
      });
    }

    if(result.length === 0) {
      bcrypt.hash(password, 10, (err, hashedPassword) => {
         if(err) {
          return res.status(500).json({
            message: "internal server error",
          });
         }
          
          AuthModel.createUser(trimmedUsername, trimmedEmail, hashedPassword, (err, result) => {
           if (err) {
             return res.status(500).json({
               message: "internal server error",
             });
           }


             return res. status(201).json({
              message: "User created successfully."
             })
          })
      })

    
    } else {
      return res.status(409).json({
        message: "Username or Email already exists.",
      });
    }
   })

}


const loginUser = (req, res) => {
  const { identifier, password } = req.body;

  AuthModel.findUser(identifier, (err, result) => {
    if (err) {
      return res.status(500).json({
        message: "Internal server error",
      });
    }

    if (result.length === 0) {
      return res.status(404).json({
        message: "User not found",
      });
    }

    const user = result[0];

    bcrypt.compare(password, user.password, (err, isMatch) => {
      if (err) {
        return res.status(500).json({
          message: "Internal server error",
        });
      }

      if (!isMatch) {
        return res.status(401).json({
          message: "Invalid password",
        });
      }

      const token = jwt.sign(
        {id: user.id},
        process.env.JWT_SECRET,
        {expiresIn: "1h"}
      )
      return res.status(200).json({
        message: "Login successful",
        token,
      });
    });
  });
};

const forgotPassword = (req, res) => {
  const { email } = req.body;
  

  if (!email) {
    return res.status(400).json({
      message: "Email is required.",
    });
  }

  const trimmedEmail = email.trim();

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if(trimmedEmail.length === 0) {
    return res.status(400).json({
      message: "Email cannot be empty"
    })
  }

  if (trimmedEmail.length > 255) {
    return res.status(400).json({
      message: "email is too long",
    });
  }

  if (!emailRegex.test(trimmedEmail)) {
    return res.status(400).json({
      message: "Invalid email format.",
    });
  }

  AuthModel.findUserByEmail(trimmedEmail, (err, result) => {
    if(err) {
      return res.status(500).json({
        message: "Internal server error"
      })
    }

    if(result.length === 0) {
      return res.status(404).json({
        message: "No account found with this email."
      })
    }

    const user = result[0];

    const resetToken = crypto.randomBytes(32).toString("hex");

    const resetTokenExpires = new Date(Date.now() + 15 * 60 * 1000);
    
    AuthModel.saveResetToken(user.id, resetToken, resetTokenExpires, (err, result) => {
      if (err) {
        return res.status(500).json({
          message: "Internal server error",
        });
      }

      const resetUrl = `http://localhost:5173/reset-password/${resetToken}`;

      console.log("Password reset URL:", resetUrl);

      return res.status(200).json({
       message: "Password reset link generated.",
      });
  });
  
    
  })
}

const resetPassword = (req, res) => {
  const { token } = req.params;
  const { password } = req.body;

  if(!password) {
    return res.status(400).json({
      message: "Passworrd is required."
    })
  }

  if(password.length < 8) {
    return res.status(400).json({
      message: "Password must be at least 8 character."
    })
  }

  AuthModel.findUserByResetToken(token, (err, result) => {
    if(err) {
      return res.status(500).json({
        message: "Internal server error."
      })
    }

    if(result.length === 0) {
      return res.status(400).json({
        message: "Invalid or expired reset token.",
      })
    }

    const user = result[0];
    const now = new Date();

    if(new Date(user.reset_token_expires) < now) {
      return res.status(400).json({
        message: "Reset token has expired.",
      });
    }

    bcrypt.hash(password, 10, (err, hashedPassword) => {
      if (err) {
        return res.status(500).json({
          message: "Internal server error.",
        });
      }

      AuthModel.resetPassword(token, hashedPassword, (err, result) => {
        if (err) {
          return res.status(500).json({
            message: "Internal server error.",
          });
        }

        return res.status(200).json({
          message: "Password reset successfully.",
        });

      })
    })
  })
}


module.exports = {
    registerUser,
    loginUser,
    forgotPassword,
    resetPassword
};