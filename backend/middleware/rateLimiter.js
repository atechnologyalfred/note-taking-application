import ratelimit from "../config/upstash.js";
const ratelimiter = async (req, res, next) => {
    try {
        const { success } = await ratelimit.limit("my-limit-key");
        if (!success) {
            return res.status(429).json({
                success: false,
                message: "Too many attemps, try again later !"
            })
        }
        next()

    } catch (err) {
        console.error(err.message)
        next(err)
    }
}
export default ratelimiter                                           