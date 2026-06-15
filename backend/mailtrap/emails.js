import { send } from "process";
import {
  PASSWORD_RESET_REQUEST_TEMPLATE,
  PASSWORD_RESET_SUCCESS_TEMPLATE,
  VERIFICATION_EMAIL_TEMPLATE,
} from "./emailTemplates.js";
import { client, sender } from "./mailtrap.config.js";
export const sendVerificationEmail = async (email, verificationToken) => {
  const recipients = [{ email }];
  try {
    const response = await client.send({
      from: sender,
      to: recipients,
      subject: "Verifiy you email",
      html: VERIFICATION_EMAIL_TEMPLATE.replace(
        "{verificationCode}",
        verificationToken,
      ),
      category: "Email Verification",
    });
    console.log("Email sent successfully", response);
  } catch (error) {
    console.error("Error in sending verification email", error);
    throw new Error(`Error sending verification email: ${error}`);
  }
};

export const sendWelcomeEmail = async (email, name) => {
  const recipients = [{ email }];
  try {
    const response = await client.send({
      from: sender,
      to: recipients,
      template_uuid: "4b577782-8a89-4f6d-b975-20e38cd97119",
      template_variables: {
        company_info_name: "Auth Company",
        name: name,
      },
    });
    console.log("Welcome Email send Successfully", response);
  } catch (error) {
    console.log("Error in sending verification email: ", error);
  }
};

export const sendPasswordResetEmail = async (email, resetUrl) => {
  const recipients = [{ email }];

  try {
    const response = await client.send({
      from: sender,
      to: recipients,
      subject: "Reset your password",
      html: PASSWORD_RESET_REQUEST_TEMPLATE.replace("{resetURL}", resetUrl),
      category: "Reset  Password",
    });
    console.log("forget Passowrd Link send to Your email ", response);
  } catch (error) {
    console.log("Error in sending froget Password URl ", error);
  }
};

export const sendResetSuccessEmail = async (email) => {
  const recipients = [{email}];
  try {
    const response = await client.send({
      from: sender,
      to: recipients,
      subject: "Password reset Successful",
      html: PASSWORD_RESET_SUCCESS_TEMPLATE,
      category: "Password Reset",
    });
    console.log("Password reset emal send successful", response);
  }catch(error) {
    console.log("Error in sending reset password email ", error);
  }
}
