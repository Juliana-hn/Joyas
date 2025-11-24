import { Router } from 'express'
import { getOrderLimit, getFilter, gethateoas } from './controller.js'

const router = Router()

router.get('/joyas', getOrderLimit);
router.get('/joyas_filter', getFilter);
// router.get('/joyas_hateoas', gethateoas);
export default router