using Microsoft.AspNetCore.Mvc;
using LetItSinkInApp.Models;
using LetItSinkInApp.Data;
using Microsoft.EntityFrameworkCore;

namespace LetItSinkInApp.Controllers;

[ApiController]
[Route("api/[controller]")]
public class QuotesController : ControllerBase
{
    //DB CONTEXT
    private readonly AppDbContext _context;

    public QuotesController(AppDbContext context) {
        this._context = context;
    }
    [HttpGet("today")]
    public async Task<ActionResult<Quote>> GetToday()
    {
       var count = await _context.Quotes.CountAsync();
       if(count == 0) return NotFound();
       var MILLI_TO_DAYS = 60 * 60 * 24 * 1000;
       var dayNumber = DateTimeOffset.UtcNow.ToUnixTimeMilliseconds() /  MILLI_TO_DAYS;
       var index = (int)(dayNumber % count);
       var res = await _context.Quotes.OrderBy(q => q.Id).Skip(index).FirstAsync();
       return Ok(res);
    }

}