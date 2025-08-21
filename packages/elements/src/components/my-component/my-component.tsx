import { Component, Prop, Watch, h } from '@stencil/core';
import { format } from '../../utils/utils';

/**
 * The default demo component
 */
@Component({
  tag: 'my-component',
  styleUrl: 'my-component.scss',
  shadow: true,
})
export class MyComponent {
  /**
   * The first name
   */
  @Prop() first!: string;
  @Watch('first')
  firstChanged() {
    console.log('CHANGE', this.first);
  }

  /**
   * The middle name
   */
  @Prop() middle?: string;

  /**
   * The last name
   */
  @Prop() last: string;

  connectedCallback() {
    console.log('connectedCallback', this.first);
  }

  componentWillLoad() {
    console.log('componentWillLoad', this.first);
  }

  componentDidLoad() {
    console.log('componentDidLoad', this.first);
  }

  private getText(): string {
    return format(this.first, this.middle, this.last);
  }

  render() {
    console.log('render', this.first);
    return <div>Hello, World! I'm {this.getText()}</div>;
  }
}
