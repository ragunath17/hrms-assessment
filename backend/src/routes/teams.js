const express = require('express');
const router = express.Router();
const { authMiddleware } = require('../middlewares/authMiddleware');
const {
  listTeams,
  createTeam,
  updateTeam,
  deleteTeam,
  assignEmployees,
  unassignEmployees
} = require('../controllers/teamController');

router.use(authMiddleware);

router.get('/', listTeams);             // GET /api/teams
router.post('/', createTeam);           // POST /api/teams
router.put('/:id', updateTeam);         // PUT /api/teams/:id
router.delete('/:id', deleteTeam);      // DELETE /api/teams/:id

router.post('/:teamId/assign', assignEmployees);       // POST /api/teams/:teamId/assign
router.delete('/:teamId/unassign', unassignEmployees); // DELETE /api/teams/:teamId/unassign

module.exports = router;
