const express = require('express');

module.exports = (client) => {
    const router = express.Router();

    // Create a new member
    router.post('/', (req, res) => {
        const { name, contact_info } = req.body;
        const request = {
            member: { name, contact_info }
        };
        client.createMember(request, (error, response) => {
            if (error) {
                return res.status(500).json({ error: error.message });
            }
            res.status(201).json(response.member);
        });
    });

    // Update an existing member
    router.put('/:id', (req, res) => {
        const { name, contact_info } = req.body;
        const request = {
            member: { id: parseInt(req.params.id), name, contact_info }
        };
        client.updateMember(request, (error, response) => {
            if (error) {
                return res.status(500).json({ error: error.message });
            }
            res.status(200).json(response.member);
        });
    });

    // List all members (placeholder)
    router.get('/', (req, res) => {
        res.status(200).json({ members: [] });
    });

    return router;
};