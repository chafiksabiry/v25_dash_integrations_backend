const axios = require('axios');

const verifyCredentials = async (tenantId, clientId, clientSecret, accessToken) => {
    try {
        const response = await axios.get(`https://graph.microsoft.com/v1.0/me`, {
            headers: {
                'Authorization': `Bearer ${accessToken}`,
                'Content-Type': 'application/json'
            }
        });

        const tenantResponse = await axios.get(`https://graph.microsoft.com/v1.0/organization`, {
            headers: {
                'Authorization': `Bearer ${accessToken}`,
                'Content-Type': 'application/json'
            }
        });

        return {
            isValid: true,
            userInfo: {
                id: response.data.id,
                email: response.data.userPrincipalName,
                displayName: response.data.displayName,
                userPrincipalName: response.data.userPrincipalName,
                jobTitle: response.data.jobTitle,
                department: response.data.department,
                roles: response.data.roles
            },
            accountInfo: {
                tenantName: tenantResponse.data.value[0].displayName,
                subscriptionId: tenantResponse.data.value[0].id,
                licenseType: tenantResponse.data.value[0].verifiedDomains[0].isDefault,
                region: tenantResponse.data.value[0].country,
                settings: tenantResponse.data.value[0].settings
            }
        };
    } catch (error) {
        return {
            isValid: false,
            error: error.message
        };
    }
};

const createMeeting = async (accessToken, meetingData) => {
    try {
        const response = await axios.post('https://graph.microsoft.com/v1.0/me/events', meetingData, {
            headers: {
                'Authorization': `Bearer ${accessToken}`,
                'Content-Type': 'application/json'
            }
        });
        return response.data;
    } catch (error) {
        throw new Error(`Failed to create Teams meeting: ${error.message}`);
    }
};

const getMeeting = async (accessToken, meetingId) => {
    try {
        const response = await axios.get(`https://graph.microsoft.com/v1.0/me/events/${meetingId}`, {
            headers: {
                'Authorization': `Bearer ${accessToken}`,
                'Content-Type': 'application/json'
            }
        });
        return response.data;
    } catch (error) {
        throw new Error(`Failed to get Teams meeting: ${error.message}`);
    }
};

const listMeetings = async (accessToken, filters = {}) => {
    try {
        const response = await axios.get('https://graph.microsoft.com/v1.0/me/events', {
            headers: {
                'Authorization': `Bearer ${accessToken}`,
                'Content-Type': 'application/json'
            },
            params: filters
        });
        return response.data;
    } catch (error) {
        throw new Error(`Failed to list Teams meetings: ${error.message}`);
    }
};

const createTeam = async (accessToken, teamData) => {
    try {
        const response = await axios.post('https://graph.microsoft.com/v1.0/teams', teamData, {
            headers: {
                'Authorization': `Bearer ${accessToken}`,
                'Content-Type': 'application/json'
            }
        });
        return response.data;
    } catch (error) {
        throw new Error(`Failed to create Teams team: ${error.message}`);
    }
};

const getTeam = async (accessToken, teamId) => {
    try {
        const response = await axios.get(`https://graph.microsoft.com/v1.0/teams/${teamId}`, {
            headers: {
                'Authorization': `Bearer ${accessToken}`,
                'Content-Type': 'application/json'
            }
        });
        return response.data;
    } catch (error) {
        throw new Error(`Failed to get Teams team: ${error.message}`);
    }
};

const listTeams = async (accessToken, filters = {}) => {
    try {
        const response = await axios.get('https://graph.microsoft.com/v1.0/me/joinedTeams', {
            headers: {
                'Authorization': `Bearer ${accessToken}`,
                'Content-Type': 'application/json'
            },
            params: filters
        });
        return response.data;
    } catch (error) {
        throw new Error(`Failed to list Teams teams: ${error.message}`);
    }
};

module.exports = {
    verifyCredentials,
    createMeeting,
    getMeeting,
    listMeetings,
    createTeam,
    getTeam,
    listTeams
}; 