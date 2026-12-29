require('esbuild').buildSync({entryPoints:['desk.js'],bundle:true,minify:true,outfile:'workspace.js'})
