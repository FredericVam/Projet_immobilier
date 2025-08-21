const ContactRepository = require("../repository/ContactRepository.js");
class ContactController {
    index (request, response) {
        const repo = new ContactRepository();
        repo.getContacts().then((users) => {
            response.render('admin/contact/index', {users})
        });
    }
};
module.exports = new ContactController();