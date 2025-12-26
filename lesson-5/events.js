const School = require('./school');

const school = new School();

school.on('bellRing', ({ priod, text }) => {
    console.log(`We need to run because ${priod} ${text}`);
});

school.startPriod();
