# Parking Lot Simulator

A Next.js application that simulates a parking lot management system with real-time occupancy tracking, admin controls, and logging.

## Features

- **Interactive Parking Map**: Visualize 60 parking spaces (40 basement, 20 ground) with real-time occupancy status
- **Space Management**: Click to toggle occupancy, right-click for context menu to reserve or force states
- **Admin Controls**: Adjust hourly parking rate and simulation speed (1x, 2x, 5x, 10x)
- **Statistics Dashboard**: View total spaces, occupied/available counts, daily income estimates, and average parking time
- **Activity Logs**: Track vehicle entries, exits, reservations, and unreservations with filtering capabilities
- **Responsive Design**: Clean, modern UI with organized panels for controls, map, and logs

## Installation

1. Clone the repository:
   ```bash
   git clone <repository-url>
   cd parking-lot-simulator
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Run the development server:
   ```bash
   npm run dev
   ```

4. Open [http://localhost:3000](http://localhost:3000) in your browser

## Usage

- **Toggle Occupancy**: Click on any parking space to simulate a vehicle entering or leaving
- **Reserve Spaces**: Right-click on a space and select "Reserve" to mark it as reserved
- **Force States**: Use the context menu to force occupy or vacate a space
- **Adjust Settings**: Use the admin controls to change the hourly rate and simulation speed
- **View Statistics**: Monitor real-time stats including occupancy rates and estimated income
- **Filter Logs**: Use the log filters to search by space code, date range, or vehicle registration

## Technologies Used

- **Next.js** - React framework for server-side rendering and static site generation
- **React** - JavaScript library for building user interfaces
- **CSS** - Styling for responsive design

## Project Structure

```
parking-lot-simulator/
├── components/
│   ├── AdminControls.js    # Admin settings for rate and speed
│   ├── ContextMenu.js      # Right-click menu for space actions
│   ├── Footer.js           # Footer component
│   ├── Header.js           # Header component
│   ├── Logs.js             # Activity logs with filtering
│   ├── Map.js              # Interactive parking lot map
│   ├── SpeedControl.js     # Speed control component
│   └── Stats.js            # Statistics dashboard
├── pages/
│   ├── _app.js             # Next.js app component
│   └── index.js            # Main page
├── styles/
│   └── globals.css         # Global styles
├── package.json            # Dependencies and scripts
└── next.config.js          # Next.js configuration
```

## Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature-name`
3. Make your changes and commit: `git commit -am 'Add new feature'`
4. Push to the branch: `git push origin feature-name`
5. Submit a pull request

## License

This project is licensed under the MIT License.
