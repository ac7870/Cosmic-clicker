// public/script.js

// --- CONFIGURATION ---
const API_URL = 'http://localhost:3000'; // The address of our back-end server

// --- DOM ELEMENTS ---
const scoreElement = document.getElementById('score-value');
const playerNameElement = document.getElementById('player-name');
const planetElement = document.getElementById('planet');

// --- FUNCTIONS ---

// Function to get the latest game state from the server
async function fetchGameState() {
    try {
        const response = await fetch(`${API_URL}/game`); // Send GET request
        const data = await response.json();

        // Update the UI with the data from the server
        scoreElement.textContent = data.score;
        playerNameElement.textContent = `Welcome, ${data.playerName}!`;
    } catch (error) {
        console.error('Failed to fetch game state:', error);
        playerNameElement.textContent = 'Error connecting to server!';
    }
}

// Function to handle the player's click
async function handlePlanetClick() {
    try {
        const response = await fetch(`${API_URL}/click`, {
            method: 'POST', // Send POST request
        });
        const data = await response.json();

        // Update the score on the screen immediately
        scoreElement.textContent = data.newScore;
    } catch (error) {
        console.error('Failed to process click:', error);
    }
}

// --- EVENT LISTENERS ---
planetElement.addEventListener('click', handlePlanetClick);

// --- INITIALIZATION ---
// Fetch the initial game state when the page loads
document.addEventListener('DOMContentLoaded', fetchGameState);