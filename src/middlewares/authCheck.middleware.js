import { getUserFromToken } from "../services/authentication.service.js";

export const checkforAuthentication = (req, res, next) => {
    const tokenCookie = req.cookies?.token;

    req.user = null;

    if (!tokenCookie) return next();

    const user = getUserFromToken(tokenCookie);
    req.user = user;

    console.log(req.user);

    return next();
};

export const checkforAuthorization = (roles = []) => {        //given default values here
    return (req, res, next) => {        

        if (!req.user) return res.end("no user req");

        if (!roles.includes(req.user.role)) return res.end("Un-Authorized Request");

        return next();
    }
};