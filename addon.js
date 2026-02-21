const { addonBuilder } = require('stremio-addon-sdk')

const manifest = {
	id: 'org.watchwrestling.addon',
	version: '0.1.0',
	name: 'WatchWrestling',
	description: 'WatchWrestling show episodes by category with multi-provider stream parts',
	contactEmail: 'pk484442@gmail.com',
	resources: ['catalog', 'meta', 'stream'],
	types: ['series'],
	catalogs: [
		{ type: 'series', id: 'watchwrestling-latest' }
	]
}

const builder = new addonBuilder(manifest)

builder.defineCatalogHandler(() => {
	return Promise.resolve({ metas: [] })
})

builder.defineMetaHandler(({ id, type }) => {
	if (!id || !type) {
		return Promise.resolve({ meta: null })
	}
	return Promise.resolve({
		meta: {
			id,
			type,
			name: 'WatchWrestling Item'
		}
	})
})

builder.defineStreamHandler(() => {
	return Promise.resolve({ streams: [] })
})

module.exports = builder.getInterface()
