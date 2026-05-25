# Resume Runner

A static, endless 3D rooftop neon-alley resume game for Jinesh Patel. Players dodge blockers, collect neon resume chips, and automatically pause after each unlock to inspect the resume sections revealed so far.

## Run Locally

Open `index.html` in a browser, or serve the folder locally:

```powershell
python -m http.server 8080
```

Then visit:

```text
http://localhost:8080
```

## Controls

- Move: Arrow keys or A/D
- Jump: Space, W, or Up
- Slide: S or Down
- Pause/resume: P or the pause button
- GitHub, LinkedIn, and email buttons appear in the unlocked Profile section

Touch controls work on mobile: swipe left/right to change lanes, up to jump, down to slide.

## Deploy

### GitHub Pages

1. Create a new GitHub repository.
2. Upload every file in this folder, including `assets/Main_RESUME.pdf`.
3. In GitHub, open Settings > Pages.
4. Set Source to `Deploy from a branch`.
5. Choose the `main` branch and `/root`, then save.
6. GitHub will give you a public Pages URL.

### Netlify

1. Go to Netlify and choose `Add new site`.
2. Drag this whole project folder into the deploy area.
3. No build command is needed.
4. Publish directory should be the project root.

### Vercel

1. Import the project repository into Vercel.
2. Framework preset: `Other`.
3. Build command: leave blank.
4. Output directory: leave blank or use `.`.
5. Deploy.
