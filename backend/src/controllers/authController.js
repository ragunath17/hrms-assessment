const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const { User, Organisation, Log } = require('../../models');

const registerOrganisation = async (req, res) => {
    try {
        const { orgName, adminName, email, password } = req.body;

        // Check required fields
        if (!orgName || !adminName || !email || !password) {
            return res.status(400).json({ message: 'All fields are required' });
        }

        // Create organisation
        const organisation = await Organisation.create({ name: orgName });

        // Hash password
        const hashedPassword = await bcrypt.hash(password, 10);

        // Create admin user
        const user = await User.create({
            organisation_id: organisation.id,
            name: adminName,
            email,
            password: hashedPassword
        });

        // Generate JWT
        const token = jwt.sign(
            { userId: user.id, orgId: organisation.id },
            process.env.JWT_SECRET,
            { expiresIn: '8h' }
        );

        // Log the action
        await Log.create({
            organisation_id: organisation.id,
            user_id: user.id,
            action: 'organisation_created',
            meta: { orgName, userId: user.id }
        });

        res.json({ token });
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: 'Server error' });
    }
};

const login = async (req, res) => {
    try {
        const { email, password } = req.body;

        // Find user
        const user = await User.findOne({ where: { email } });
        if (!user) return res.status(400).json({ message: 'Invalid credentials' });

        // Check password
        const match = await bcrypt.compare(password, user.password);
        if (!match) return res.status(400).json({ message: 'Invalid credentials' });

        // Generate JWT
        const token = jwt.sign(
            { userId: user.id, orgId: user.organisation_id },
            process.env.JWT_SECRET,
            { expiresIn: '8h' }
        );

        // Log login
        await Log.create({
            organisation_id: user.organisation_id,
            user_id: user.id,
            action: 'user_login',
            meta: {}
        });

        res.json({ token });
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: 'Server error' });
    }
};

module.exports = { registerOrganisation, login };
