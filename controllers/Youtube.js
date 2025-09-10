const path = require('path')
 const { response } = require('express')
 const dashboardYt = async ( req, res= response )=>{

  res.sendFile(path('../public/index.html' ) )

}

module.exports = dashboardYt