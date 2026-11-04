import IGyle from '../api/IGyle';

export const isGyleActive = (gyle: Pick<IGyle, 'dtStarted' | 'dtEnded'>, now = Date.now()) => {
  return gyle.dtStarted != null && (gyle.dtEnded == null || gyle.dtEnded > now);
};
