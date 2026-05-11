class CountdownTimer {
  constructor({ selector, targetDate }) {
    this.selector = document.querySelector(selector);
    this.targetDate = targetDate;

    this.refs = {
      days: this.selector.querySelector('[data-value="days"]'),
      hours: this.selector.querySelector('[data-value="hours"]'),
      mins: this.selector.querySelector('[data-value="mins"]'),
      secs: this.selector.querySelector('[data-value="secs"]'),
    };

    this.start();
  }

  start() {
    setInterval(() => {
      const currentTime = Date.now();
      const time = this.targetDate - currentTime;

      if (time <= 0) {
        this.updateClockface({
          days: 0,
          hours: 0,
          mins: 0,
          secs: 0,
        });

        return;
      }

      const days = Math.floor(time / (1000 * 60 * 60 * 24));

      const hours = Math.floor(
        (time % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60),
      );


      const mins = Math.floor(
        (time % (1000 * 60 * 60)) / (1000 * 60),
      );

      const secs = Math.floor((time % (1000 * 60)) / 1000);

      this.updateClockface({ days, hours, mins, secs });
    }, 1000);
  }

  updateClockface({ days, hours, mins, secs }) {
    this.refs.days.textContent = days;
    this.refs.hours.textContent = this.pad(hours);
    this.refs.mins.textContent = this.pad(mins);
    this.refs.secs.textContent = this.pad(secs);
  }

  pad(value) {
    return String(value).padStart(2, '0');
  }
}

new CountdownTimer({
  selector: '#timer-1',
  targetDate: new Date('August 16, 2026 23:59:59'),
});