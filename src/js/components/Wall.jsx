import React, { Component } from 'react';
import ReactDOM from 'react-dom';
import PropTypes from 'prop-types';
import { SetTileImageStyle } from './Tile.jsx';

const WallPanel = (props) => {
	const foundPerm = [];
	const mainPerm = props.data.perm.filter((index) =>
		!props.found.includes(Math.trunc(index / 4))
	);
	for (let i = 0; i < props.found.length; i++) {
		foundPerm.push(...props.data.perm.filter((index) =>
			(Math.trunc(index / 4) == props.found[i])
		));
	}
	// The groups whose connection has been named or passed on. Each one's
	// solution is printed under its own row, so the wall explains itself: the
	// four groups used to be named one at a time in a single line at the
	// bottom, which a game that is only a wall never reached.
	const asked = props.asked || [];
	const rows = [];
	for (let i = 0; i < 4; i++) {
		const cols = [];
		for (let j = 0; j < 4; j++) {
			const found = i < props.found.length;
			const index = 
				found ? (foundPerm[i * 4 + j])
				: mainPerm[(i - props.found.length) * 4 + j];
			const btnColor =
				(props.selected.includes(index)) ? 'btn-dark'
				: found ? WallPanel.btnColors[i] :
				'btn-light';
			const handleClick = ((index) => ((e) => {
				e.target.blur();
				props.onClick(index);
			}))(index);
			const clue = props.data.groups[Math.trunc(index / 4)].data[index % 4];
			// Every row keeps its colour while the connections are being
			// named: the rows already answered are the ones being read, so
			// nothing is faded. The row being asked for is ringed instead.
			const btnStyle = {};
			if (i == props.index && i < props.found.length)
				btnStyle.outline = '3px solid #212529';
			if ('image' in clue)
				SetTileImageStyle(btnStyle, clue.image);
			cols.push(
			<div key={j} className="col d-flex justify-content-center align-items-center px-0 wall-col">
				<button type="button" className={`btn btn-lg w-100 h-100 ${btnColor}`} onClick={handleClick} style={btnStyle} dangerouslySetInnerHTML={
					('html' in clue) ? {__html: clue.html} : null
				}>
					{ ('text' in clue) ?
						<h2 className="mb-0 wall-clue" style={{
							fontSize: 'clamp(10px, 3.6vw, 32px)',
							lineHeight: '1.12'
						}}>{clue.text}</h2> :
						null
					}
				</button>
			</div>
			);
		}
		// The group's own solution, under its own four tiles, once its
		// connection has been named or passed on — or all four at once when
		// the wall is revealed. A row not explained yet gives nothing away.
		const group = (i < props.found.length) ? props.found[i] : null;
		const explained = group != null &&
			(props.isRevealed || asked.includes(group));
		rows.push(
		<div key={i} className="d-flex flex-column flex-fill w-100">
			<div className="row flex-fill w-100 align-self-center wall-row">
				{cols}
			</div>
			{ (!explained) ? null : (
			<div className="row">
				<div className="col">
					<h5 className="mb-0" style={{
						color: 'midnightblue',
						fontSize: 'clamp(11px, 2.6vw, 18px)'
					}}>{props.data.groups[group].solution}</h5>
				</div>
			</div>
			) }
		</div>
		);
	}
	const numLives = (props.lives == undefined) ? 3 : props.lives;
	const strikesFrom = (props.livesFrom == undefined) ? 2 : props.livesFrom;
	const strikes = [];
	const strikeToken = (
		<h3 className="mb-0 text-danger">
			{'\u2717'}
		</h3>
	);
	const isCustomLifeToken = 'lifeToken' in props && props.lifeToken;
	const isCustomTextLifeToken =
		isCustomLifeToken && 'text' in props.lifeToken;
	const isCustomHtmlLifeToken =
		isCustomLifeToken && 'html' in props.lifeToken;
	const isCustomImageLifeToken =
		isCustomLifeToken && 'image' in props.lifeToken;
	const lifeTokenText = (isCustomLifeToken && 'text' in props.lifeToken) ?
		props.lifeToken.text : '\u03c0';
	const hasLifeTokenText = !isCustomLifeToken || isCustomTextLifeToken;
	const lifeToken = hasLifeTokenText ? <h3
		className="d-flex align-items-center justify-content-center mb-0 text-info"
	>
		<b>{lifeTokenText}</b>
	</h3> : null;
	const lifeTokenStyle = { flex: 1 };
	const strikeTokenStyle = { flex: 1 };
	if (isCustomImageLifeToken) {
		SetTileImageStyle(lifeTokenStyle, props.lifeToken.image);
	}
	for (let i = 0; i < numLives; i++) {
		const isStrike = props.strikes > i;
		const isCustomHtml = !isStrike && isCustomHtmlLifeToken;
		strikes.push(<div key={i}
			style={isStrike ? strikeTokenStyle : lifeTokenStyle}
			className="d-flex align-items-center justify-content-center"
			dangerouslySetInnerHTML={
				isCustomHtml ? {
					__html: props.lifeToken.html
				} : null
			}
		>{isCustomHtml ? null : (isStrike ? strikeToken : lifeToken)}</div>);
	}
	const strikesVisible = props.found.length >= strikesFrom;
	rows.push(
	<div key={'stats'} className="row">
		<div className="col d-flex align-items-center mt-1">
			<div className={`d-flex justify-content-around align-items-stretch h-100${strikesVisible ? '' : ' invisible'}`} style={{
				width: '120px'
			}}>
				{strikes}
			</div>
			<div className="progress position-relative flex-fill ml-2" style={{
				margin: '10px 0px',
				backgroundColor: '#66e'
			}}>
				<div className="progress-bar" style={{
					backgroundColor: '#448',
					transition: 'width .1s ease',
					width: `${props.progressVal}%`
				}}>
				</div>
			</div>
			{ props.skillLabel ? (
				<div className="ml-2 text-muted align-self-center"
					style={{ whiteSpace: 'nowrap' }}>
					{props.skillLabel}
				</div>
			) : null }
		</div>
	</div>
	);
	return rows;
};
WallPanel.btnColors = [
	'btn-success', 'btn-danger', 'btn-warning', 'btn-info'
];
WallPanel.propTypes = {
	index: PropTypes.number.isRequired,
	progressVal: PropTypes.number.isRequired,
	selected: PropTypes.arrayOf(PropTypes.number.isRequired).isRequired,
	found: PropTypes.arrayOf(PropTypes.number.isRequired).isRequired,
	strikes: PropTypes.number.isRequired,
	lives: PropTypes.number,
	livesFrom: PropTypes.number,
	skillLabel: PropTypes.string,
	isRevealed: PropTypes.bool.isRequired,
	asked: PropTypes.arrayOf(PropTypes.number),
	onClick: PropTypes.func.isRequired
};

export default WallPanel;
