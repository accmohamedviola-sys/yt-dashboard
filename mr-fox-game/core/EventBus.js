/**
 * ناقل أحداث عام للتواصل بين الموديولات.
 */
class EventBus extends Phaser.Events.EventEmitter {}

const Bus = new EventBus();

export default Bus;
