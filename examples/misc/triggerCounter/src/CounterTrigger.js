/**
 * A trigger that counts how often game entities enter or leave its region.
 * In contrast to the base trigger, the counters only change on actual
 * state transitions. Repeated checks while an entity stands still inside
 * or outside the region do not affect the counters.
 *
 * @author Mugen87
 */

import { Trigger } from '../../../../build/yuka.module.js';

class CounterTrigger extends Trigger {

	constructor( triggerRegion ) {

		super( triggerRegion );

		this.enterCount = 0;
		this.leaveCount = 0;

		this._insideEntities = new Set(); // entities currently inside the region

	}

	check( entity ) {

		const touching = this.region.touching( entity );
		const inside = this._insideEntities.has( entity );

		if ( touching === true && inside === false ) {

			this._insideEntities.add( entity );
			this.enterCount ++;
			this.onEnter( entity );

		} else if ( touching === false && inside === true ) {

			this._insideEntities.delete( entity );
			this.leaveCount ++;
			this.onLeave( entity );

		}

		return this;

	}

	reset() {

		this.enterCount = 0;
		this.leaveCount = 0;
		this._insideEntities.clear();

		return this;

	}

	onEnter( /* entity */ ) {}

	onLeave( /* entity */ ) {}

}

export { CounterTrigger };
