const download = {
  method: ['GET', 'POST'],
  handler: async function (req, reply) {
    const { importModule } = this.app.bajo
    const crudSkel = await importModule('waibuDb:/lib/crud/skel.js')
    const options = { forceShowId: false, hidden: ['id'] }
    const layoutTpl = 'sumba.layout:/default.html'
    return await crudSkel.call(this, 'SumbaDownload', req, reply, { title: req.t('downloadList'), layoutTpl, options })
  }
}

export default download
