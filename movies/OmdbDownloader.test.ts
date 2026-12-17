import { OmdbDownloader } from './OmdbDownloader'

describe('OmdbDownloader.buildUrl', () => {
    it('looks up by IMDb ID alone when one is known, ignoring title and year', () => {
        // OMDb matches on `t=` when both are sent, which once filled "The Christmas Switch" (2026, tt39313557)
        // with a 2014 Canadian film of the same name.
        const url = OmdbDownloader.buildUrl('key', 'The Christmas Switch', '2026', 'tt39313557')
        expect(url).toBe('https://www.omdbapi.com/?apikey=key&i=tt39313557')
    })

    it('looks up by title and year when there is no IMDb ID', () => {
        const url = OmdbDownloader.buildUrl('key', 'Wicker & Co', '2026', null)
        expect(url).toBe('https://www.omdbapi.com/?apikey=key&t=Wicker%20%26%20Co&y=2026')
    })

    it('reads the IMDb ID from a title link with or without a trailing slash', () => {
        expect(OmdbDownloader.getImdbId('https://www.imdb.com/title/tt6611324/')).toBe('tt6611324')
        expect(OmdbDownloader.getImdbId('https://www.imdb.com/title/tt29283995')).toBe('tt29283995')
        expect(OmdbDownloader.getImdbId('')).toBeNull()
    })
})
