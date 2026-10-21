// Templates remount on navigation, so each route plays the enter animation.
export default function RootTemplate({ children }) {
  return <div className='page-enter'>{children}</div>;
}
