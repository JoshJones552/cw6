import React, { Component } from 'react';

class List extends Component {
  render() {
    const items = this.props.items || [];
    if (items.length === 0) return <p className="empty" role="status">No produce matches. Try another search or filter.</p>;
    return <ul className="produce-list">{items.map(item => <li key={item.id || item.name}>{item.name}<span>{item.type}</span></li>)}</ul>;
  }
}

export default List;
