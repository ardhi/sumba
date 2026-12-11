async function siteId (opts = {}) {
  opts.strict = opts.strict ?? true
  return {
    properties: [{
      name: 'siteId',
      type: 'string',
      maxLength: 50,
      strict: opts.strict,
      ref: {
        siteId: {
          model: 'SumbaSite',
          field: 'id',
          searchField: 'hostname',
          fields: ['id', 'hostname']
        }
      },
      index: true
    }]
  }
}

export default siteId
