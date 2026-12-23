# Plugin overrides

Files here replace their root counterparts when `scripts/sync-plugin.mjs` builds `plugin/`.

The Claude plugin directory refuses text updates to a plugin that contains commands, variables, web addresses or bare file names. The directory version therefore leaves out the lessons file and GitHub sharing. The repository version keeps both.
