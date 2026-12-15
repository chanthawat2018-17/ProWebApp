const express = require('express');
const router = express.Router();
const partController = require('../controller/partController');

router.get('/', partController.getAllParts);
router.get('/:partID', partController.getPartById);
router.post('/', partController.createPart);
router.put('/:partID', partController.updatePart);
router.delete('/:partID', partController.deletePart);

module.exports = router;
