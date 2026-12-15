const functions = require('firebase-functions')
const admin = require('firebase-admin')

admin.initializeApp()

exports.functions = functions
exports.admin = admin
exports.db = admin.firestore()
exports.auth = admin.auth()
exports.cloudRegion = process.env.FUNCTIONS_EMULATOR ? 'us-central1' : 'asia-southeast1'
