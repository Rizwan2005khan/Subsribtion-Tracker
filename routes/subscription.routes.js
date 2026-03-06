import { Router } from "express";
import authorize, { getUserSubscriptions } from "../middlewares/auth.middleware.js";
import { createSubscription } from "../controllers/subscription.controller.js";

const subscriptionRouter = Router();

subscriptionRouter.get("/", (req, res) => {
    res.send({title: 'Get all Subscriptions'});
})
subscriptionRouter.get("/:id", (req, res) => {
    res.send({title: 'Get Subscription details'});
})
subscriptionRouter.post("/", authorize, createSubscription)
subscriptionRouter.put("/:id", (req, res) => {
    res.send({title: 'Update Subscription details'});
})
subscriptionRouter.delete("/", (req, res) => {
    res.send({title: 'Delete Subscription'});
})

subscriptionRouter.get('/user/:id', authorize, getUserSubscriptions)

subscriptionRouter.put('/:id/cancel', (req, res) => {
    res.send({title: 'Cancel a subscription'})
})

subscriptionRouter.get('/upcoming-renewals', (req, res) => {
    res.send({title: 'Get upcoming renewals'})
})

export default subscriptionRouter;

