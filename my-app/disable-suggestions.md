# Complete Guide to Disable All Inline Suggestions

## Step 1: Restart VS Code/Cursor
1. Close VS Code/Cursor completely
2. Reopen the application
3. Open your project

## Step 2: Disable Extensions (CRITICAL)
1. Press `Ctrl+Shift+X` to open Extensions
2. Search for and **DISABLE** these extensions:
   - GitHub Copilot
   - Cursor AI
   - Tabnine
   - IntelliCode
   - Any AI coding assistants
   - TypeScript Importer
   - Auto Import
   - Path Intellisense

## Step 3: Disable Cursor AI Features
1. Press `Ctrl+Shift+P`
2. Type "Cursor: Disable AI" and run it
3. Or go to Settings → Search "cursor" → Disable all Cursor features

## Step 4: Apply Global Settings
1. Press `Ctrl+Shift+P`
2. Type "Preferences: Open Settings (JSON)"
3. Copy the contents from `global-settings.json` and paste into your global settings

## Step 5: Use Workspace File
1. Double-click the `workspace.code-workspace` file in `.vscode` folder
2. This opens the project with workspace-specific settings

## Step 6: Final Check
1. Press `Ctrl+Shift+P`
2. Type "Developer: Reload Window"
3. Test typing in a file - no suggestions should appear

## If Still Not Working:
1. Check if you're using Cursor (not VS Code)
2. Look for any AI extensions in the Extensions panel
3. Try opening the project in regular VS Code instead of Cursor
4. Check the status bar for any AI indicators and click to disable them

## Alternative: Use Regular VS Code
If Cursor is causing issues, download and use regular VS Code instead, which has fewer AI features by default.

