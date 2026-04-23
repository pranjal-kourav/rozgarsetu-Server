import express from "express";

import {
    handleDeactiveSeeker,
    handleCreateSeeker,
    handleGetSeeker
} from "../controllers/seeker.controller.js";

import validateBody from "../middlewares/validateBody.middleware.js";

import {
    seekerSchema,
    checkUserId
} from "../schemas/seeker.schema.js";
import { handleAppliedByUpdate } from "../controllers/jobPosting.controller.js";
import { checkSeekerId } from "../schemas/jobPosting.schema.js";
import { handleJobApply, handleGetAllJobs } from "../controllers/jobApplication.controller.js";
import { jobApplicationSchema } from "../schemas/jobApplication.schema.js";
import { handleCreateGigService, handleDeleteGigService, handleGetGigsBySeekerId, handleUpdateGigService } from "../controllers/gigService.controller.js";
import { gigServiceSchema, updateGigService } from "../schemas/gigService.schema.js";

const router = express.Router();

/** GET cannot reliably carry JSON body in browsers; accept userId in query (or body for API tools). */
const parseSeekerUserIdForGet = (req, res, next) => {
    const rawUserId = req.query?.userId ?? req.body?.userId;
    const parsed = checkUserId.safeParse({ userId: rawUserId });
    if (!parsed.success) {
        return res.status(400).json({
            err: "Validation Failed",
            details: parsed.error.issues.map((e) => ({
                field: e.path.length ? e.path.join(".") : "(root)",
                message: e.message,
            })),
        });
    }
    req.parsedBody = parsed.data;
    return next();
};

router.post('/create',
    validateBody(seekerSchema),
    handleCreateSeeker
);

router.get('/',
    parseSeekerUserIdForGet,
    handleGetSeeker
);

router.post('/deactivate',
    validateBody(checkUserId),
    handleDeactiveSeeker
);

router.post('/update-job/:jobId',
    validateBody(checkSeekerId),
    handleAppliedByUpdate
);

router.get('/jobs',
    handleGetAllJobs
);

router.post('/apply-jobs/:jobId',
    validateBody(jobApplicationSchema),
    handleJobApply
);

router.get('/get-gigs/:seekerId',
    handleGetGigsBySeekerId
);

router.post('/create-gig',
    validateBody(gigServiceSchema),
    handleCreateGigService
);

router.route('/gig/:gigId')
    .delete(handleDeleteGigService)
    .post(
        validateBody(updateGigService),
        handleUpdateGigService
    );

export default router;