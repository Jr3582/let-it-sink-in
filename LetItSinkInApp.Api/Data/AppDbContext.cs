using Microsoft.EntityFrameworkCore;
using LetItSinkInApp.Models;

namespace LetItSinkInApp.Data;

public class AppDbContext(DbContextOptions<AppDbContext> options) : DbContext(options)
{
    public DbSet<Post> Posts => Set<Post>();
    public DbSet<Quote> Quotes => Set<Quote>();
}