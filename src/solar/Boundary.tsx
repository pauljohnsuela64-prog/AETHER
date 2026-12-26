import {Component,type ReactNode} from 'react'
export class Boundary extends Component<{children:ReactNode,onFail:()=>void},{failed:boolean}>{
  state={failed:false}
  static getDerivedStateFromError(){return {failed:true}}
  componentDidCatch(){this.props.onFail()}
  render(){return this.state.failed?null:this.props.children}
}
