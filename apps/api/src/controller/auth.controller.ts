import type { RequestHandler } from "express";
import { handler } from "../index";

export const authenticationHandlerSignupEmail: RequestHandler = async (req, res) => {
    try {

        const response = await handler(req, res);
        return response;
      } catch (err: any) {
    
        return res.status(400).json({
    
          success: false,
    
          message: err.message,
    
        });
    
      }
}

export const authenticationHandlerSigninEmail: RequestHandler = async (req, res) => {
    try {

        const response = await handler(req, res);
        return response;
      } catch (err: any) {
    
        return res.status(400).json({
    
          success: false,
    
          message: err.message,
    
        });
    
      }

}