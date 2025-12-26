const EventEmitter = require('events');

class School extends EventEmitter {
    startPriod() {
        console.log('Class Started');

        setTimeout(() => {
            this.emit('bellRing', {
                priod: 'first',
                text: 'priod ended',
            });
        }, 2000);
    }
}

module.exports = School;
