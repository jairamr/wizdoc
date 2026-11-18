# To Do list

Following are the actions you must take to tune the site to reflect your project.

## Docusausus Configuration

Docusaurus configuration is in the file *docusaurus.config.ts*. These are the configuration settings that you must change.

1. ***Title, Tagline, favicon -*** things you want to show in your home page.
2. ***url, baseurl -*** the production url for you documents and the base name for your website (typically, your project's name).
3. ***organizationName, projectName -*** your GitHub coords.
4. **Documents only** - in *'presets'* array, *'docs'* object, change *'routeBasePath'* to '/'
5. If you want to enable editing from your published site, set *'editUrl'* to the GitHub treee/branch.
6. If you don't want to support blogs in your documenation site, remover the ***blogs*** entry.
7. Navigation Bar at the top of the screen can have a list of items. Change *'sidebarId'* and *'label'* as appropriate.
    1. If you change the sidebar id, include it in the ***'sidebars.ts'*** file.
8. If you are not supporting blogs here, remove the blog entry,
9. Edit the GitHub URL to point to your Github page for this project.

## CI Pipleline

