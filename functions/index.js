const functions = require('firebase-functions');
const admin = require('firebase-admin');

// Initialize Firebase Admin SDK
if (!admin.apps.length) {
  admin.initializeApp();
}

// Import function modules
const donations = require('./donations');
const ngos = require('./ngos');
const assignments = require('./assignments');
const analytics = require('./analytics');

// Export donation-related functions
exports.onDonationCreated = donations.onDonationCreated;
exports.onNGOUpdated = donations.onNGOUpdated;
exports.processAssignments = donations.processAssignments;
exports.cleanupExpiredDonations = donations.cleanupExpiredDonations;

// Export NGO management functions
exports.registerNGO = ngos.registerNGO;
exports.updateNGOProfile = ngos.updateNGOProfile;
exports.getNGOAssignments = ngos.getNGOAssignments;

// Export assignment functions
exports.acceptAssignment = assignments.acceptAssignment;
exports.rejectAssignment = assignments.rejectAssignment;
exports.markDelivered = assignments.markDelivered;
exports.getAssignmentDetails = assignments.getAssignmentDetails;

// Export analytics functions
exports.getDonationStatistics = analytics.getDonationStatistics;
exports.generateDailyReport = analytics.generateDailyReport;
exports.getSystemHealth = analytics.getSystemHealth;

console.log('🚀 Community Food Surplus Router Functions initialized');
