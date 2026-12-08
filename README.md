# Axel Voitier’s project index

Edit projects.toml to change the title, introduction and project entries. Move an entire [[projects]] block to change the reading order. Copy a block to add a project. Place its logo in assets and set logo to the relative filename.

Set site_title for the name shown in the header and the page title. Add install = "any command" to a project to show a copyable command with its links. Filters are built from each project’s kind; choose their style with filters = "buttons" or "dots" (or append ?filters=dots to the page URL).

assets/hero.svg is the artwork beside the title, drawn in the brand colour. Replace it, or delete the file to hide it.

Choose atlas, index or shelf in the layout field. To compare them temporarily, append ?layout=atlas, ?layout=index or ?layout=shelf to the page URL.

Run python3 build.py with Python 3.11 or later. Open dist/index.html directly or serve dist with a static server. The project list is ordinary HTML and requires no JavaScript; filters, search and copy buttons use a little and stay hidden without it. Theme preference is stored in the visitor’s browser.

For GitHub Pages, place the source at the root of the user-site repository and select GitHub Actions under Settings → Pages → Build and deployment. The included workflow builds and deploys changes to the default branch. The .openai directory is specific to the Sites preview.
