import { Component, Prop, State, Watch, h } from '@stencil/core';

/**
 * Format a date into an inlined text
 */
@Component({
  tag: 'ob-date-time',
  styleUrl: 'date-time.scss',
  shadow: true,
})
export class DateTime {
  @State() parsedDate: Date;
  @State() isDateValid = true;
  @State() dateTime: string;
  @State() dateTimeLabel: string;

  /**
   * Hide the year in the date
   */
  @Prop() hideYear = false;

  /**
   * Hide the time to show only the date
   * When true, the `hideSeconds`and `hideTimezone` attributes are ignored
   */
  @Prop() hideTime = false;

  /**
   * Hide the seconds in the time
   */
  @Prop() hideSeconds = false;

  /**
   * Hide the timezone in the time
   */
  @Prop() hideTimezone = false;

  /**
   * Date to render.
   * Can be provided as Date object, ISO format or as number of milliseconds since January 1, 1970, UTC
   */
  @Prop() date!: Date | string | number;

  @Watch('date')
  @Watch('hideYear')
  @Watch('hideTime')
  @Watch('hideSeconds')
  @Watch('hideTimezone')
  dateChanged() {
    console.log('CHANGE', this.date);
    this.parsedDate = new Date(this.date);
    this.isDateValid = this.isValid(this.date);
    if (this.isDateValid) {
      this.dateTimeLabel = this.computeDateTimeLabel(this.parsedDate);
      this.dateTime = this.computeDateTimeValue(this.parsedDate);
    }
  }

  connectedCallback() {
    this.dateChanged();
  }

  componentWillLoad() {
    this.dateChanged();
  }


  /** Compute the datetime html attribute */
  private computeDateTimeValue(date: Date): string {
    const { pad } = this;
    let val = `${pad(date.getFullYear(), 4)}-${pad(date.getMonth())}-${pad(date.getDate())}`;
    if (!this.hideTime) {
      val += ` ${pad(date.getHours())}:${pad(date.getMinutes())}${this.hideSeconds ? '' : `:${pad(date.getSeconds())}`}`;
      if (!this.hideTimezone) {
        val += this.getUtcOffsetValue(date);
      }
    }
    return val;
  }

  /** Compute the date time label */
  private computeDateTimeLabel(date: Date): string {
    return date.toISOString();
  }

  /** Pad the number or string with '0' on 2 caracters */
  private pad(val: string | number, maxLength = 2): string {
    return val.toString().padStart(maxLength, '0');
  }

  /** Generate the timezone value to use in date time */
  private getUtcOffsetValue(date: Date): string {
    const offset = date.getTimezoneOffset(); // in minutes
    const sign = offset <= 0 ? '+' : '-';
    const absOffset = Math.abs(offset);
    const hours = Math.floor(absOffset / 60);
    const minutes = absOffset % 60;
    return `${sign}${this.pad(hours)}${this.pad(minutes)}`;
  }

  private isValid(date: Date | string | number): boolean {
    const d = date instanceof Date ? date : new Date(date);
    return !isNaN(d.getTime());
  }

  render() {
    return <time dateTime={this.dateTime} innerHTML={this.dateTimeLabel}></time>;
  }
}
