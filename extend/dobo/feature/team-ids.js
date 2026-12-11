async function teamIds (opts = {}) {
  opts.strict = opts.strict ?? true
  return {
    properties: [{
      name: 'teamIds',
      type: 'array',
      default: [],
      strict: opts.strict,
      ref: {
        teamIds: {
          model: 'SumbaTeam',
          field: 'id',
          searchField: 'name',
          fields: ['id', 'alias', 'name']
        }
      }
    }]
  }
}

export default teamIds
