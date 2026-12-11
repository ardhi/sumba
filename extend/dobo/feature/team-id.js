async function teamId (opts = {}) {
  opts.strict = opts.strict ?? true
  return {
    properties: [{
      name: 'teamId',
      type: 'string',
      maxLength: 50,
      required: true,
      strict: opts.strict,
      ref: {
        site: {
          model: 'SumbaSite',
          field: 'id',
          type: '1:1',
          fields: ['id', 'alias', 'hostname', 'title']
        },
        team: {
          model: 'SumbaTeam',
          field: 'id',
          type: '1:1',
          labelField: 'name',
          searchField: 'name',
          fields: ['id', 'name']
        }
      },
      index: true
    }]
  }
}

export default teamId
