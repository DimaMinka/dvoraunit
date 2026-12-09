import { FIXED_CALLSIGNS, SquadId } from './gearMock';

/**
 * 7 squads x 30 slots = 210 globally unique tactical callsigns.
 * Distributed non-alphabetically across all squads with zero duplicates.
 */
export const SQUAD_CALLSIGNS: Record<SquadId, readonly string[]> = {
  'SQ-00': [
    'VECTOR', 'WARDEN', 'TITANIUM', 'SPARK', 'STORM',
    'ZEPHYR', 'TALON', 'VORTEX', 'SHIELD', 'STRIKE',
    'FLARE', 'SUMMIT', 'RANGER', 'THUNDER', 'CRESTFALL',
    'VALKYRIE', 'ORACLE', 'GUARDIAN', 'TEMPEST', 'SPECTRAL',
    'BASTION', 'CITADEL', 'ZENITH', 'AURORA', 'SOLARIS',
    'VANGUARD', 'CENTURION', 'PALADIN', 'AEGIS', 'HORIZON',
  ],
  'SQ-01': [
    'FOX', 'IMPACT', 'EDGE', 'ONYX', 'MUSTANG',
    'HAVOC', 'MAVERICK', 'MATRIX', 'PULSE', 'CROW',
    'CONDUIT', 'FALCON', 'ALPHA', 'HAMMER', 'FERRUM',
    'ARROW', 'LASER', 'KRAKEN', 'NOVA', 'DINGO',
    'OTTER', 'JOKER', 'BASALT', 'PINION', 'NEEDLE',
    'ASHEN', 'GRIFFIN', 'BADGER', 'GLINT', 'MAGMA',
  ],
  'SQ-02': [
    'BLADE', 'OMEGA', 'COYOTE', 'CIPHER', 'CASTOR',
    'HARPY', 'BREACH', 'MISSILE', 'INFERNO', 'HUNTER',
    'PAVISE', 'KITE', 'AXION', 'LIMA', 'OPTIC',
    'HOUND', 'JET', 'HYDRA', 'GHOST', 'RHINO',
    'KNIGHT', 'ICARUS', 'FORGE', 'BRICK', 'BLITZ',
    'CANYON', 'GALE', 'FANG', 'COBRA', 'ORION',
  ],
  'SQ-03': [
    'HORNET', 'CREST', 'GECKO', 'PANTHER', 'DAGGER',
    'MAGNUM', 'PROWLER', 'MERCURY', 'SCARAB', 'EPOCH',
    'MONGOOSE', 'NEMESIS', 'CROSS', 'KILO', 'COBALT',
    'METEOR', 'VIPER', 'OXIDE', 'MARLIN', 'GOLIATH',
    'SCORPION', 'WOLF', 'COMET', 'ECHO', 'PARAGON',
    'ATLAS', 'BANDIT', 'ENIGMA', 'TITAN', 'CINDER',
  ],
  'SQ-04': [
    'ROOK', 'LEOPARD', 'LYNX', 'LOCUST', 'RECON',
    'PISTON', 'NITRO', 'BISON', 'MORTAR', 'IRON',
    'CYCLONE', 'DUNE', 'RIDGE', 'GAMMA', 'QUARTZ',
    'INDIGO', 'RAVEN', 'PHANTOM', 'NIGHT', 'IBEX',
    'GRIZZLY', 'FROST', 'MIRAGE', 'EMBER', 'PEGASUS',
    'GARNET', 'OCTANE', 'SABER', 'PLASMA', 'COUGAR',
  ],
  'SQ-05': [
    'GRIM', 'GRANITE', 'KRYPTON', 'CARBINE', 'KODIAK',
    'BOLT', 'DELTA', 'DRONE', 'JAVELIN', 'BULLET',
    'CEDAR', 'SHARK', 'OCELOT', 'PYRO', 'DUSK',
    'BRONZE', 'FERAL', 'IRIDIUM', 'HALO', 'HELIX',
    'MONARCH', 'RAZOR', 'SENTINEL', 'CLAW', 'OUTLAW',
    'JAGUAR', 'BARON', 'NEON', 'KESTREL', 'EAGLE',
  ],
  'SQ-06': [
    'CALIBER', 'OBSIDIAN', 'ION', 'ORBIT', 'DRIFT',
    'DIRK', 'POLARIS', 'MAMBA', 'IGNIS', 'GLACIER',
    'PUMA', 'PYTHON', 'KINETIC', 'ANVIL', 'NOMAD',
    'RAPTOR', 'PATRIOT', 'MONOLITH', 'SHADOW', 'LION',
    'LANCE', 'RIPTIDE', 'APEX', 'JACKAL', 'ODIN',
    'STRIKER', 'HERON', 'PRISM', 'DEMON', 'REAPER',
  ],
  'SQ-07': [
    'PHOENIX', 'GATOR', 'MARS', 'CORSAIR', 'CACTUS',
    'NEBULA', 'HAWK', 'FURY', 'RELIC', 'SPECTRE',
    'BLAZE', 'LITHIUM', 'MANTIS', 'GRAVEL', 'PIKE',
    'MACE', 'NEXUS', 'RIFLE', 'FLINT', 'BRAVO',
    'DRACO', 'PELICAN', 'BEACON', 'OSPREY', 'LEGION',
    'CRATER', 'JADE', 'COPPER', 'EXILE', 'CRUX',
  ],
};

export function getSquadCallsign(squadId: SquadId, slot: number): string {
  const fixed = FIXED_CALLSIGNS[squadId]?.[slot];
  if (fixed) return fixed;
  const bank = SQUAD_CALLSIGNS[squadId];
  const callsign = bank?.[slot - 1];
  return callsign ?? `OP-${String(slot).padStart(2, '0')}`;
}
