const Realties = require('../entity/Realty.js');
const ContactRepository = require('../repository/ContactsRepository.js');
const bcrypt = require('bcryptjs');

class BienController {
    index (request, response) {
        response.render('biens/index')
    }
    process(request, response) {

        let entity = new Contact();
        entity.setGender(request.body.gender)
              .setLastname(request.body.lastname)
              .setFirstname(request.body.firstname)
              .setEmail(request.body.email)
              .setPhone(request.body.phone)
              .setInfo(request.body.info)

        const repo = new ContactRepository();    
        repo.add(entity, request.params.id).then(()=>{
            let entity = new Realtie();
            entity.setAddress1(request.body.address1)
                  .setAddress2(request.body.address2)
                  .setTown(request.body.town)
                  .setZipcode(request.body.zipcode)
                  .setType(request.body.type)
                  .setArea(request.body.area)
                  .setRoom(request.body.room)
                  .setPrice(request.body.price)
                  .setSold(request.body.sold)
                  .setOnline(request.body.online)
                  .setInfo(request.body.info)

            const repo = new RealtiesRepository();
            repo.add(entity,request.params.id).then(() =>{
                response.redirect('/listing');

            })
        })
    }







};
module.exports = new BienController();