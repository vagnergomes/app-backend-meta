const express = require('express');
const router = express.Router();
const LoginLdapController = require('../controllers/LoginLdapController')

router.post('/login', LoginLdapController.login);
router.post('/refresh-token', LoginLdapController.refreshToken);

module.exports = router


