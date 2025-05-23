import { NextFunction, Request, Response } from "express";
import jwt from "jsonwebtoken";
import { jwtSecret } from "../config";

function verifyJWT(req: Request, res: Response, next: NextFunction) {
    const token = req.headers['authorization']?.split(' ')[1];

    if (!token) {
        res.sendStatus(401);
        return;
    }

    try {
        const isValidToken = jwt.verify(token, jwtSecret);

        if (!isValidToken) {
            res.json({
                error: 401,
                message: "Unauthorized"
            })
            res.sendStatus(401);
            return;
        }

        next();
    } catch {
        res.sendStatus(403);
    }
}

export default verifyJWT;
