import express from "express";
import validateBody from "../middlewares/validateBody.middleware.js";
import { hirerSchema, updateHirerScehma, checkUserId } from "../schemas/hirer.schema.js";
import { checkHirerId, createJobSchema, selectApplicantSchema } from "../schemas/jobPosting.schema.js";

import {
    handleGetHirer,
    handleCreateNewHirer,
    handleUpdateHirer
} from "../controllers/hirer.controller.js";

import {
    handleCreateJob,
    handleGetJobs,
    handleSeeApplicants,
    handleSelectApplicant
} from "../controllers/jobPosting.controller.js";
import { handleGetAllGigs, handleGetInfo } from "../controllers/gigService.controller.js";

const router = express.Router();

/** GET cannot reliably carry JSON body in browsers; accept hirerId in query (or body for API tools). */
const parseHirerIdForGet = (req, res, next) => {
    const rawHirerId = req.query?.hirerId ?? req.body?.hirerId;
    const parsed = checkHirerId.safeParse({ hirerId: rawHirerId });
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
    validateBody(hirerSchema),
    handleCreateNewHirer
);

router.post('/update',
    validateBody(updateHirerScehma),
    handleUpdateHirer
);

router.post('/create-job',
    validateBody(createJobSchema),
    handleCreateJob
);

router.get('/see-applicants/:jobId',
    parseHirerIdForGet,
    handleSeeApplicants
);

router.get('/jobs',
    parseHirerIdForGet,
    handleGetJobs
);

router.post('/select-applicant/:jobId',
    validateBody(selectApplicantSchema),
    handleSelectApplicant
);

router.get('/gigs',
    handleGetAllGigs
);

router.get('/gig/:gigId',
    handleGetInfo
);

router.get('/:userId',
    handleGetHirer
);


export default router;